declare module "*.svg" {
  const content: FC<SvgProps>
  // eslint-disable-next-line import/no-unused-modules
  export default content
}

declare module "*.png" {
  import type { ImageSourcePropType } from "react-native"

  const value: ImageSourcePropType
  // eslint-disable-next-line import/no-unused-modules
  export default value
}

declare module "*.jpg" {
  import type { ImageSourcePropType } from "react-native"

  const value: ImageSourcePropType
  // eslint-disable-next-line import/no-unused-modules
  export default value
}
