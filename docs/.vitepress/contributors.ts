export interface Contributor {
  /** 展示昵称 */
  name: string
  /** GitHub 用户名（可选：填写后自动生成 GitHub 主页与头像地址） */
  github?: string
  /** 个人主页链接（未填 github 时使用；若同时填写则优先使用此链接） */
  url?: string
  /** 本地头像路径（位于 docs/public，如 /avatar-xxx.jpg）或图片外链；留空则按 github 自动获取 */
  avatar?: string
  /** 角色标签，如：发起与维护 / 内容共建 / 排版校对 */
  role: string
  /** 一句话贡献说明 */
  bio: string
}

export const REPO_OWNER = 'QTH1225'
export const REPO_NAME = 'Research-guide'
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`

/**
 * 手册贡献者清单（首页维护者卡片头像叠放、首页底部贡献者墙与「关于作者」页共用此数据源）。
 *
 * 新增贡献者只需在数组末尾追加一项：
 * {
 *   name: '昵称',
 *   github: 'GitHubUsername',
 *   role: '内容共建',
 *   bio: '补充了 XXX 章节实战与勘误',
 * }
 */
export const contributors: Contributor[] = [
  {
    name: 'Yana',
    github: 'QTH1225',
    avatar: '/avatar-github.jpg',
    role: '发起与维护',
    bio: '体系规划、35 节正文撰写与站点维护',
  },
]

export function getContributorUrl(item: Contributor): string | undefined {
  if (item.url) return item.url
  if (item.github) return `https://github.com/${item.github}`
  return undefined
}

export function getContributorAvatar(item: Contributor): string | undefined {
  if (item.avatar) return item.avatar
  if (item.github) return `https://avatars.githubusercontent.com/${item.github}?s=128`
  return undefined
}
