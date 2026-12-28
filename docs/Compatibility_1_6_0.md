---
id: Compatibility_1_6_0
title: v1.6.0 compatibility changes
---

## End of WASM smart contract support

PlatON previously supported both the Ethereum Virtual Machine (EVM) and WebAssembly (WASM). **Starting at the v1.6.0 (Hawking) activation block, PlatON mainnet disables WASM contract execution.**

| Operation | Behavior after activation |
| --- | --- |
| Deploy or migrate a WASM contract | Blocked, including deployment through an EVM contract. |
| Call an existing WASM contract | Blocked, including read-only calls and calls from other contracts. |
| Inspect historical records | Confirmed transactions, contract code, and stored data remain on-chain. Nodes replay historical blocks under the rules in force at the time. |

If a transaction attempts a blocked operation, all execution changes in that transaction revert. Gas used is still charged. Reading stored data differs from calling a contract method, which requires execution even for a read-only query.

## Updating an application

Disable queries, transfers, and withdrawals that depend on WASM execution. Check indirect calls from other contracts as well. The upgrade does not convert existing contracts or move their state to the EVM.

For new deployments, follow the [Solidity quick start](./solidity合约入门手册.md).

## Documentation archive

These guides describe WASM development before the upgrade. They are for historical reference only. Their deployment and execution instructions no longer apply to mainnet.

- [WASM virtual machine](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/docs/WASM%E8%99%9A%E6%8B%9F%E6%9C%BA.md)
- [Getting started](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/docs/wasm%E5%85%A5%E9%97%A8%E6%89%8B%E5%86%8C.md)
- [Contract development costs](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/docs/wasm%E5%90%88%E7%BA%A6%E5%BC%80%E5%8F%91%E6%88%90%E6%9C%AC.md)
- [Contract development best practices](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/docs/wasm%E5%90%88%E7%BA%A6%E5%BC%80%E5%8F%91%E6%9C%80%E4%BD%B3%E5%AE%9E%E8%B7%B5.md)
- [Contract API](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/docs/wasm%E5%90%88%E7%BA%A6API.md)

[Browse the full documentation snapshot before v1.6.0](https://github.com/PlatONnetwork/docs/tree/106e3447e27fc249276ffc25cea91d2875660090/docs)
