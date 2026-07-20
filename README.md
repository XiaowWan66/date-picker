# 我们的约会选择器

一个使用原生 HTML、CSS 和 JavaScript 制作的手机端约会选择网页。

## 如何打开

直接双击 `index.html`，即可在浏览器中运行。

## 最常修改的地方

- 修改首页文字：打开 `index.html`。
- 修改颜色和样式：打开 `css/style.css`，优先修改文件顶部 `:root` 中的颜色。
- 修改约会方案：打开 `js/app.js`，编辑最上方 `datePlans` 中的 `title` 和 `description`。

每个约会方案都使用以下格式：

```javascript
{
    title: "约会标题",
    description: "约会的具体描述。"
}
```

添加新方案时，注意相邻的两个 `{ ... }` 之间需要英文逗号。
