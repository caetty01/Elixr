# Ryzen Singularity Package

This package contains the initial Ryzen Singularity migration modules for Elixr.

## Files

- `Move.toml`: package metadata and named addresses.
- `sources/ethernaut_registry.move`: initial challenge registry module.

## Typical Flow

Use root scripts:

```bash
yarn build:ryzen
yarn test:ryzen
yarn deploy:ryzen
```

These commands execute helper routines in `client/scripts/ryzen_contracts.mjs`.
