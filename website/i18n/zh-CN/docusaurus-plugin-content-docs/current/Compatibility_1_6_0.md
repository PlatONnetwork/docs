---
id: Compatibility_1_6_0
title: v1.6.0 兼容性变更
---

## WASM 智能合约支持终止

PlatON 早期版本同时支持以太坊虚拟机（EVM）和 WebAssembly（WASM）。**自 v1.6.0（Hawking）激活区块起，PlatON 主网已禁用 WASM 合约执行。**

| 操作 | 升级后的行为 |
| --- | --- |
| 部署或迁移 WASM 合约 | 禁止执行，包括通过 EVM 合约间接部署。 |
| 调用已有 WASM 合约 | 禁止执行，包括只读调用和通过其他合约发起的调用。 |
| 查阅历史记录 | 已确认的交易、合约代码和存储数据仍然保留。节点按历史区块当时的协议规则回放交易。 |

交易一旦触发上述限制，整笔交易的执行结果将回退，已使用的 Gas 仍会计费。读取链上存储和调用合约方法有区别。即使方法只读，调用它也需要执行合约代码。

## 已有应用如何调整

请停用依赖 WASM 合约执行的查询、转账和资产提取等功能，同时检查其他合约是否间接调用了这些合约。此次升级不会自动将已有合约或其状态迁移到 EVM。

新合约请参考 [Solidity 入门手册](./solidity合约入门手册.md) 进行开发和部署。

## 历史文档

以下资料保留了升级前的 WASM 开发方式，仅供历史查阅。其中的部署和调用步骤已不适用于当前主网。

- [WASM 虚拟机](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/website/i18n/zh-CN/docusaurus-plugin-content-docs/current/WASM%E8%99%9A%E6%8B%9F%E6%9C%BA.md)
- [入门手册](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/website/i18n/zh-CN/docusaurus-plugin-content-docs/current/wasm%E5%85%A5%E9%97%A8%E6%89%8B%E5%86%8C.md)
- [合约开发成本](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/website/i18n/zh-CN/docusaurus-plugin-content-docs/current/wasm%E5%90%88%E7%BA%A6%E5%BC%80%E5%8F%91%E6%88%90%E6%9C%AC.md)
- [合约开发最佳实践](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/website/i18n/zh-CN/docusaurus-plugin-content-docs/current/wasm%E5%90%88%E7%BA%A6%E5%BC%80%E5%8F%91%E6%9C%80%E4%BD%B3%E5%AE%9E%E8%B7%B5.md)
- [合约 API](https://github.com/PlatONnetwork/docs/blob/106e3447e27fc249276ffc25cea91d2875660090/website/i18n/zh-CN/docusaurus-plugin-content-docs/current/wasm%E5%90%88%E7%BA%A6API.md)

[查看升级前的完整文档快照](https://github.com/PlatONnetwork/docs/tree/106e3447e27fc249276ffc25cea91d2875660090/website/i18n/zh-CN/docusaurus-plugin-content-docs/current)
