# ตัวแปรพื้นฐาน
APP_NAME := $(shell mvn help:evaluate -Dexpression=project.artifactId -q -DforceStdout)
VERSION := $(shell mvn help:evaluate -Dexpression=project.version -q -DforceStdout)
JAR_FILE := target/$(APP_NAME)-$(VERSION).jar

.PHONY: help install build run clean test dev

help: ## แสดงคำสั่งทั้งหมดที่มี
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## ติดตั้ง dependencies ทั้งหมด
	mvnw install -DskipTests

build: clean ## Build โปรเจกต์เป็นไฟล์ JAR
	mvnw package -DskipTests

run: ## รันแอปพลิเคชัน (โหมดปกติ)
	mvnw spring-boot:run 

dev: ## รันแอปพลิเคชันพร้อม Profile 'dev'
	mvnw spring-boot:run -Dspring-boot.run.profiles=dev

clean: ## ลบโฟลเดอร์ target (Build artifacts)
	mvnw clean

test: ## รัน Unit Test ทั้งหมด
	mvnw test

db-repair: ## สั่ง Flyway/Liquibase ให้ซ่อมแซม Schema (ถ้ามี)
	mvnw flyway:repair

docker-build: build ## Build Docker Image (ต้องมี Dockerfile)
	docker build -t $(APP_NAME):$(VERSION) .

docker-run: ## รันแอปพลิเคชันผ่าน Docker
	docker run -p 8080:8080 $(APP_NAME):$(VERSION)