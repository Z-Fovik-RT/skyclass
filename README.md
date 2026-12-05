# SkyClass 学习通｜智慧树网课助手

学习通 / 智慧树自动刷课脚本，支持 icodef、N1 搜题、大学搜题酱与自定义 AI 接口。

## 功能

- 视频 / 音频倍速播放
- 文档阅读、章节自动切换
- icodef / N1 / 大学搜题酱题库
- 自定义 OpenAI 兼容 AI 接口
- 作业 / 考试自动答题
- 弹题 / 随堂练习自动处理

## 安装

1. 打开 [SkyClass.user.js](./skyclass-chaoxing.user.js) 的 raw 链接
2. 在 ScriptCat / Tampermonkey 中安装
3. 在页面右上角浮窗中配置题库 Key / AI 接口

## 使用

- 视频助手：自动播放视频、音频、文档
- 回答问题助手：自动作答题库 / AI 答案
- 搜题：手动输入题目查询
- 设置：配置题库 Key、AI 接口与模型

## 配置

题库：
- icodef.com（无需 Key）
- N1 搜题（需 API Key）
- 大学搜题酱（需扫码登录）

AI：
- 支持 OpenAI 兼容接口（/v1/chat/completions）
- 支持自定义请求体模板
- 支持多模型切换
