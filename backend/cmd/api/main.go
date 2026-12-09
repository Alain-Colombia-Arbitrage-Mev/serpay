// Servicio HTTP del portal de clientes de inkuby.
package main

import (
	"context"
	"errors"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/inkuby/portal/internal/api"
	"github.com/inkuby/portal/internal/config"
	"github.com/inkuby/portal/internal/crypto"
	"github.com/inkuby/portal/internal/media"
	"github.com/inkuby/portal/internal/payments"
	"github.com/inkuby/portal/internal/store"
)

func main() {
	log := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{Level: slog.LevelInfo}))

	cfg, err := config.Load()
	if err != nil {
		log.Error("config", "err", err)
		os.Exit(1)
	}
	master, err := crypto.NewMaster(cfg.MasterKey)
	if err != nil {
		log.Error("crypto", "err", err)
		os.Exit(1)
	}
	var st store.Store = store.NewMemory()
	if cfg.D1DatabaseID != "" && cfg.D1APIToken != "" {
		st = store.NewD1(cfg.D1AccountID, cfg.D1DatabaseID, cfg.D1APIToken)
		log.Info("storage", "backend", "d1")
	} else {
		log.Warn("storage", "backend", "memoria", "hint", "configura D1_DATABASE_ID para persistir")
	}

	var objects media.Store
	if cfg.R2AccessKey != "" {
		r2, err := media.NewR2(cfg.R2AccountID, cfg.R2AccessKey, cfg.R2Secret, cfg.R2Bucket, cfg.R2Endpoint)
		if err != nil {
			log.Error("r2", "err", err)
			os.Exit(1)
		}
		objects = r2
		log.Info("objetos", "backend", "r2", "bucket", cfg.R2Bucket)
	} else {
		fs, err := media.NewFS(cfg.StorageDir)
		if err != nil {
			log.Error("fs", "err", err)
			os.Exit(1)
		}
		objects = fs
		log.Warn("objetos", "backend", "disco", "dir", cfg.StorageDir)
	}

	pay := payments.New(cfg.NOWPaymentsKey, cfg.NOWPaymentsIPN, cfg.NOWPaymentsSand)
	srv := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           api.New(cfg, st, objects, master, pay, log).Routes(),
		ReadHeaderTimeout: 10 * time.Second,
	}

	go func() {
		log.Info("escuchando", "port", cfg.Port)
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Error("serve", "err", err)
			os.Exit(1)
		}
	}()

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()
	<-ctx.Done()
	shutdown, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	_ = srv.Shutdown(shutdown)
}
