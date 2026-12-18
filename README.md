# Lin Studio 作品集网站

这是一个原生 HTML/CSS/JavaScript 的静态个人作品集网站，无需安装依赖或构建。

## 本地预览

双击 `index.html`，或在本目录运行 `npx serve .`。

## 个性化

- 将页面中的 `Lin` / `LIN STUDIO` 换成你的名字或品牌。
- 搜索 `hello@example.com`，替换为自己的联系邮箱。
- 当前作品卡片使用 CSS 绘制的概念预览图。若要展示真实作品，可将截图放进本目录并把卡片预览替换为 `<img src="images/作品名.jpg" alt="作品名">`，再在 `style.css` 为图片设 `width:100%;height:100%;object-fit:cover`。
- 编辑 `index.html` 中每张作品卡片的标题、介绍、年份、分类。

## 发布到公网

将此目录上传到 GitHub，然后在仓库 Settings → Pages 中启用 GitHub Pages（Deploy from a branch，选择 main / root），完成后即可获得公开的 `https://<用户名>.github.io/<仓库名>/` 网址。也可将整个目录拖放到 Netlify Drop 发布。
