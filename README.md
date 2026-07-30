# Ollama Local Experiment

This project tests calling a local Ollama model from a Node.js script.

## Purpose

The goal is to verify whether a backend-style Node.js script can call a local open-source model through Ollama’s HTTP API.

## What was tested

- Verified Ollama locally.
- Pulled `qwen2.5:1.5b`.
- Called Ollama from Node.js using `/api/chat`.
- Received a model response in the terminal.

## How to run

powershell:
node .\index.mjs
