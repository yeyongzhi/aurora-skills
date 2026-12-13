/** 仓库地址与分支的唯一定义，站点内所有 GitHub 链接都从这里派生。 */
export const REPO_URL = 'https://github.com/yeyongzhi/aurora-skills'
export const REPO_BRANCH = 'master'

function encodePath(path: string): string {
  return path.split('/').map(encodeURIComponent).join('/')
}

/** GitHub 页面链接（浏览、Blame 等）。 */
export function githubFileUrl(path: string): string {
  return `${REPO_URL}/blob/${REPO_BRANCH}/${encodePath(path)}`
}

/** GitHub 原始文件链接，用于图片预览等直接取内容的场景。 */
export function githubRawUrl(path: string): string {
  return `https://raw.githubusercontent.com/yeyongzhi/aurora-skills/${REPO_BRANCH}/${encodePath(path)}`
}
