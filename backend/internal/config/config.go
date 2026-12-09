// Package config carga la configuración del servicio desde variables de entorno.
package config

import (
	"encoding/base64"
	"fmt"
	"os"
	"strings"
)

type Config struct {
	Port       string
	PublicURL  string
	AdminToken string

	MasterKey []byte // 32 bytes, de MASTER_KEY en base64

	R2AccountID string
	R2AccessKey string
	R2Secret    string
	R2Bucket    string
	R2Endpoint  string

	D1AccountID  string
	D1DatabaseID string
	D1APIToken   string

	NOWPaymentsKey   string
	NOWPaymentsIPN   string
	NOWPaymentsSand  bool
	ListingFeeUSD    float64
}

func Load() (*Config, error) {
	c := &Config{
		Port:       env("PORT", "8080"),
		PublicURL:  strings.TrimRight(env("PUBLIC_URL", "http://localhost:8080"), "/"),
		AdminToken: os.Getenv("ADMIN_TOKEN"),

		R2AccountID: os.Getenv("R2_ACCOUNT_ID"),
		R2AccessKey: os.Getenv("R2_ACCESS_KEY_ID"),
		R2Secret:    os.Getenv("R2_SECRET_ACCESS_KEY"),
		R2Bucket:    env("R2_BUCKET", "inkuby-media"),
		R2Endpoint:  os.Getenv("R2_ENDPOINT"),

		D1AccountID:  os.Getenv("D1_ACCOUNT_ID"),
		D1DatabaseID: os.Getenv("D1_DATABASE_ID"),
		D1APIToken:   os.Getenv("D1_API_TOKEN"),

		NOWPaymentsKey:  os.Getenv("NOWPAYMENTS_API_KEY"),
		NOWPaymentsIPN:  os.Getenv("NOWPAYMENTS_IPN_SECRET"),
		NOWPaymentsSand: os.Getenv("NOWPAYMENTS_SANDBOX") == "true",
		ListingFeeUSD:   15000,
	}

	if raw := os.Getenv("MASTER_KEY"); raw != "" {
		key, err := base64.StdEncoding.DecodeString(raw)
		if err != nil || len(key) != 32 {
			return nil, fmt.Errorf("MASTER_KEY debe ser 32 bytes en base64")
		}
		c.MasterKey = key
	}
	if c.MasterKey == nil {
		return nil, fmt.Errorf("falta MASTER_KEY (32 bytes en base64)")
	}
	return c, nil
}

func env(k, def string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return def
}
