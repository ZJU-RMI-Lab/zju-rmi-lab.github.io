# 展示素材来源

论文卡片采用对应论文原文中的方法图，文件名与论文记录的 id 对应。

## 首页

- 玉泉校区照片：用户于 2026-11-29 提供，来源为知乎 @安静，原文件名为 `v2-bbcd9dcdebb4a08a6c25365075c95ea3_r.jpg`。根据用户要求完成去水印编辑后，保存为 `src/assets/yuquan-campus.png`（2087 × 754）。
- `HomeCover.astro` 在桌面端按 5:2 裁切展示，窄屏保留完整画面；Astro 在构建时生成多个尺寸的 WebP，不使用远程图片。
- 旧 SSR 首页轮播及三个专用短视频已移除。留存的 SSR 照片来自官方项目页 https://ssr-humanoid.github.io/ 。Media 论文视频另见 `docs/MEDIA.md`。

## Media

- START：https://www.youtube.com/watch?v=j85qVv_kVyI
- MOVE：https://www.youtube.com/watch?v=Z3P2voPS_F0
- PIE：https://www.youtube.com/watch?v=XsjFNcND6js

这三个视频的预览图来自各自YouTube封面，Media中的视频和论文链接独立维护。

## 标志与字体

- 浙江大学标志：浙江大学官方校标页面 https://www.zju.edu.cn/514/listm.htm 。
- RMI实验室标志：用户于2026-11-26提供的 `logo-06.png`，原件保存在 `public/images/brand/logo-06.png`。
- `public/images/brand/rmi-lab.svg` 内嵌原PNG，通过 viewBox（19, 0, 5372, 2140）裁去外围空白，保留原始像素、配色、文字与透明度；这不是重新绘制的矢量标志。页头、页脚和favicon共用该文件。
- `public/images/brand/zhejiang-university.svg` 同样仅裁去原校标外围空白（67, 44, 175, 175），用于页脚两枚标志实际可见边缘的对齐。
- Source Sans 3、Source Serif 4通过对应Fontsource包本地加载，许可证随包提供。

People中的人员名单和已有照片由实验室提供。2026-11-29补充朱秋国、吴俊、王谦实、于瑞骐的原始照片；`imageCrop` 以原图像素定义正方形取景（x、y、size、width、height），由页面裁切显示，原文件保持不变。素材原有权利与署名要求不因进入本仓库而改变。
