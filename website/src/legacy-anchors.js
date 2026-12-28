// Fragments never reach the HTTP server. Match only sections removed from
// these pages. In Java_SDK the unsuffixed headings belong to EVM contracts.
const retiredSections = new Map([
  ['PlatON_Overview_DevGuide', [
    'wasm-contract-development', 'wasm合约开发',
  ]],
  ['PlatON_Overall_Solution', [
    'wasm-contract', 'wasm-virtual-machine', 'toolchain',
    'wasm-contract-execution-process', 'gas-billing-for-wasm-contracts',
    'verifiable-contract-scheme', 'verifiable-contract-execution-process',
    '可验证合约方案', '可验证合约执行流程',
    'wasm合约wasm-contract', 'wasm虚拟机', '工具链', 'wasm合约执行流程', 'wasm合约gas计费',
  ]],
  ['Java_SDK', [
    'wasm-contract-call', 'compile-wasm-source-code', 'wasm-smart-contract-java-packaging-class',
    'building-and-deploying-smart-contracts-1', 'smart-contract-validity-1',
    'transactionmanager-1', 'gasprovider-1', 'invoking-transactions-and-events-1',
    'call-constant-method-1',
    'wasm合约调用', '编译wasm合约源代码', 'wasm智能合约java包装类',
    '构建与部署智能合约-1', '智能合约有效性-1', '交易管理器-1', 'gas提供者-1',
    '调用交易和事件-1', '调用常量方法-1',
  ]],
  ['Python_SDK', [
    '4-sdk-calls-to-wasm-contract', '1-use-platon-cdt-to-compile-wasm-contract-locally',
    '2-deploy-helloworld-contract-wasm-type-through-python-sdk',
    '3-send-transaction-to-helloworld-contract-wasm-contract', '4-event-call-of-wasm-contract',
    'sdk-对wasm合约的调用', '1-使用platon-cdt在本机对wasm合约进行编译',
    '2--通过python-sdk对helloworld合约wasm类型部署',
    '3-对helloworld合约进行交易发送wasm合约', '4-wasm合约的事件调用',
  ]],
  ['Verifiable_Computation', [
    'compiling-verifiable-contract', 'how-it-works-1',
    'platon的vc架构图', '可验证合约编译', '可验证合约是如何工作的',
  ]],
]);

function redirectRetiredSection() {
  if (!window.location.hash) return;

  const url = new URL(window.location.href);
  const path = url.pathname.replace(/\/(?:index\.html)?$/, '');
  const start = path.lastIndexOf('/') + 1;
  const sections = retiredSections.get(path.slice(start));
  if (!sections) return;

  let id;
  try {
    id = decodeURIComponent(url.hash.slice(1)).toLowerCase();
  } catch {
    // Leave malformed bookmarks alone.
    return;
  }
  if (!sections.includes(id)) return;

  url.pathname = path.slice(0, start) + 'Compatibility_1_6_0/';
  url.hash = '';
  window.location.replace(url.href);
}

// Handle direct visits, native fragment changes, and Docusaurus navigation.
if (typeof window !== 'undefined') {
  redirectRetiredSection();
  window.addEventListener('hashchange', redirectRetiredSection);
}

module.exports = { onRouteUpdate: redirectRetiredSection };
