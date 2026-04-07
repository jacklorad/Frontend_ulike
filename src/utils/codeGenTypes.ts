/**
 * 代码生成类型枚举（HTML / MULTI_FILE 保留以兼容历史库表与工具链；产品主流程仅使用 VUE_PROJECT）
 */
export enum CodeGenTypeEnum {
  HTML = 'html',
  MULTI_FILE = 'multi_file',
  VUE_PROJECT = 'vue_project',
}

/**
 * 产品主流程固定使用的生成类型（对话、预览解析、部署目录均按此处理）
 */
export const PRODUCT_CODE_GEN_TYPE = CodeGenTypeEnum.VUE_PROJECT

/** 将库表中的 codeGenType 规范为当前产品使用的类型（旧值仍可读，行为上按 Vue 工程处理） */
export function effectiveCodeGenType(_stored?: string | null): CodeGenTypeEnum {
  return PRODUCT_CODE_GEN_TYPE
}

/**
 * 代码生成类型配置（仅 Vue 对用户可选；其余仅供展示兼容）
 */
export const CODE_GEN_TYPE_CONFIG = {
  [CodeGenTypeEnum.HTML]: {
    label: '原生 HTML（历史）',
    value: CodeGenTypeEnum.HTML,
  },
  [CodeGenTypeEnum.MULTI_FILE]: {
    label: '多文件（历史）',
    value: CodeGenTypeEnum.MULTI_FILE,
  },
  [CodeGenTypeEnum.VUE_PROJECT]: {
    label: 'Vue 项目模式',
    value: CodeGenTypeEnum.VUE_PROJECT,
  },
} as const

/**
 * 代码生成类型选项（用于下拉选择）
 */
export const CODE_GEN_TYPE_OPTIONS = Object.values(CODE_GEN_TYPE_CONFIG).map((config) => ({
  label: config.label,
  value: config.value,
}))

/**
 * 格式化代码生成类型
 */
export const formatCodeGenType = (type: string | undefined): string => {
  if (!type) return 'Vue 项目模式'
  const config = CODE_GEN_TYPE_CONFIG[type as CodeGenTypeEnum]
  if (config) {
    if (type === CodeGenTypeEnum.VUE_PROJECT) return 'Vue 项目模式'
    return `${config.label} → 统一按 Vue 工程生成`
  }
  return 'Vue 项目模式'
}

/**
 * 获取所有代码生成类型
 */
export const getAllCodeGenTypes = () => {
  return Object.values(CodeGenTypeEnum)
}

/**
 * 检查是否为有效的代码生成类型
 */
export const isValidCodeGenType = (type: string): type is CodeGenTypeEnum => {
  return Object.values(CodeGenTypeEnum).includes(type as CodeGenTypeEnum)
}
