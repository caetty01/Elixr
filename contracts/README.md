## RiseIn Contracts

This directory now tracks the RiseIn platform migration path for Elixr contracts.

## Structure

- `risein/Move.toml`: Move package manifest for RiseIn (Singularity/Aptos) modules.
- `risein/sources`: RiseIn module sources (Move).
- `src`: Legacy Solidity sources retained temporarily while migration is in progress.

## Usage

Use root-level scripts for migration-safe workflows:

```shell
yarn build:risein
yarn test:risein
yarn deploy:risein
```

For local RiseIn network setup:

```shell
yarn network
```

## Notes

- Legacy EVM commands are still available via `yarn evm:*` scripts only for migration comparison.
- New development should target `contracts/risein` first.
