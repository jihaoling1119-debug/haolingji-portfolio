# HAOLING JI 陶艺家官方网站

使用原生 HTML、CSS 和 JavaScript 的静态网站。首次访问默认显示日语，可切换简体中文。站点使用系统字体，源码可直接作为静态产物部署。

## 本地预览

在仓库根目录运行 `python3 -m http.server 3000`，在本机浏览器访问 `http://localhost:3000/`。

## 部署

| 平台 | 配置 |
| --- | --- |
| GitHub Pages | 在 **Settings → Pages** 中选择 **Deploy from a branch**，选择包含站点文件的分支和 **/(root)**，然后保存。仓库根目录中的 `.nojekyll` 会跳过 Jekyll 处理。 |
| Cloudflare Pages | 创建 Pages 项目并连接此仓库，选择包含站点文件的生产分支。框架预设选 **None**，构建命令留空，构建输出目录填 `.`，根目录留空。 |

页面资源使用相对路径，可在独立域名根目录和 GitHub Pages 的仓库子路径下访问。

## 更新内容

- 在 `index.html` 中更新日语正文和对应的 `data-zh` 中文译文。
- 将授权公开的图片加入 `assets/`，用带有替代文本的 `img` 替换相应的 `.image-space` 元素，并更新图注。
- 在对应栏目补充真实的创作资料、展览记录、履历及可公开的联系方式。
