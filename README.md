# Elixr

Elixr is the RiseIn platform migration of the original Ethernaut-style smart contract wargame.

The goal of this repository is to port contract logic, deployment flows, and challenge mechanics from the historical Solidity/EVM implementation to the RiseIn stack (Singularity, Aptos, and related chains) while preserving level intent and gameplay flow.

## Migration Status

This repository is currently in migration mode.

- Existing Solidity-era assets are being replaced with RiseIn-native equivalents (Move modules for Singularity/Aptos).
- Build, deployment, and test workflows are being moved from EVM tooling to RiseIn ecosystem tooling.
- Frontend and scripting integration are being updated to consume the new contract interfaces.

## Project Goals

- Preserve challenge semantics while adapting to RiseIn (Singularity/Aptos) execution and security models.
- Remove legacy Solidity and Foundry assumptions from the long-term code path.
- Keep project structure organized so each level can be iterated and validated independently.

## Local Development

During migration, commands and setup may evolve.

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Configure environment:

   ```bash
   cp .env-sample .env
   ```

   Set at least:

   - `RISEIN_NETWORK_URL`
   - `RISEIN_ACCOUNT_ADDRESS`
   - `RISEIN_ACCOUNT_PRIVATE_KEY`

3. Build RiseIn contracts:

   ```bash
   yarn build:risein
   ```

4. Run RiseIn tests:

   ```bash
   yarn test:risein
   ```

5. Deploy RiseIn contracts:

   ```bash
   yarn deploy:risein
   ```

6. Run frontend locally:

   ```bash
   yarn start:ethernaut
   ```

7. Track migration changes and contract porting inside `contracts/risein` and `client/scripts`.

## Commands

- `yarn build:risein`: build RiseIn contract package (Move modules for Singularity/Aptos)
- `yarn test:risein`: run RiseIn contract tests
- `yarn deploy:risein`: deploy RiseIn contracts and sync deployment metadata
- `yarn network`: run RiseIn local network helper flow

Legacy EVM compatibility commands are currently available with `yarn evm:*` prefixes during transition.

## Contributing

Contributions are welcome, especially around contract migration correctness, tooling updates, and test coverage.

Please follow the [Contributor's Guide](./CONTRIBUTING.md).
