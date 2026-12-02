# HAOLING JI 陶艺家官方网站

使用原生 HTML、CSS 和 JavaScript 的静态网站。首次访问默认显示日语，可通过页头的 JP / CN / EN 切换日语、简体中文和英语。浏览器会记住所选语言。源码可直接作为静态产物部署。

## 本地预览

在仓库根目录运行 `python3 -m http.server 3000`，在本机浏览器访问 `http://localhost:3000/`。

## 部署

| 平台 | 配置 |
| --- | --- |
| GitHub Pages | 在 **Settings → Pages** 中选择 **Deploy from a branch**，选择包含站点文件的分支和 **/(root)**，然后保存。仓库根目录中的 `.nojekyll` 会跳过 Jekyll 处理。 |
| Cloudflare Pages | 创建 Pages 项目并连接此仓库，选择包含站点文件的生产分支。框架预设选 **None**，构建命令留空，构建输出目录填 `.`，根目录留空。 |

页面资源使用相对路径，可在独立域名根目录和 GitHub Pages 的仓库子路径下访问。

## 更新内容

- 在 `index.html` 中更新日语正文和对应的 `data-zh` 中文译文、`data-en` 英文译文。导航等无障碍标签使用 `aria-label`、`data-zh-label` 和 `data-en-label`。页面标题及描述的译文在 `assets/site.js`。
- 将授权公开的图片加入 `assets/`，用带有替代文本的 `img` 替换相应的 `.image-space` 元素，并更新图注。
- 在对应栏目补充真实的创作资料、展览记录、履历及可公开的联系方式。

## 字体

`assets/fonts/` 包含本地 WOFF2 字体 Noto Serif JP、Noto Serif SC 和 Cormorant Garamond，以及各自的 SIL Open Font License。字体保留 300–500 字重和当前页面所用字符。新增字符若超出子集覆盖范围，浏览器会使用系统衬线字体。添加作品资料后，可从上游字体重新生成 WOFF2 子集以覆盖新文案。

- [Noto Serif JP](https://github.com/google/fonts/tree/main/ofl/notoserifjp)
- [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc)
- [Cormorant Garamond](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond)
