# 豆包API配置说明

## 404错误解决方案

如果遇到 `POST https://ark.cn-beijing.volces.com/api/v3/chat/completions 404` 错误，需要配置正确的API endpoint。

## 配置步骤

### 1. 获取API Key
1. 访问 [火山引擎控制台](https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey)
2. 创建或获取你的 API Key

### 2. 创建推理接入点（Endpoint）
1. 访问 [模型推理](https://console.volcengine.com/ark/region:ark+cn-beijing/endpoint)
2. 点击"创建推理接入点"
3. 选择模型：豆包-lite-4k 或其他豆包模型
4. 创建后会得到一个 Endpoint ID，格式如：`ep-20241228171809-lfnxl`

### 3. 更新配置文件

编辑 `config.ts` 文件：

```typescript
export const API_CONFIG = {
  // 替换为你的API Key
  apiKey: '你的API_KEY',
  // API端点（保持不变）
  baseUrl: 'https://ark.cn-beijing.volces.com/api/v3',
  // 替换为你创建的Endpoint ID
  modelEndpoint: 'ep-xxxxxxxxxxxxx-xxxxx',
};
```

### 4. 重启开发服务器

```bash
npm run dev
```

## 注意事项

- **不要使用模型名称**（如 `doubao-lite-4k`）作为 model 参数
- **必须使用 Endpoint ID**（如 `ep-20241228171809-lfnxl`）
- API Key 格式：一串UUID格式的字符串
- 确保已在火山引擎控制台开通模型服务

## 参考文档

- [火山引擎豆包API文档](https://www.volcengine.com/docs/82379/1298459)
- [创建推理接入点](https://www.volcengine.com/docs/82379/1099522)
