const NARROWEST_CROPPED_RATIO = 1.3;
const LOWEST_SHARPNESS = 0.6;

type Picture = { naturalWidth: number; naturalHeight: number; clientWidth: number };

export function pictureFit({ naturalWidth, naturalHeight, clientWidth }: Picture) {
  const isWide = naturalWidth >= naturalHeight * NARROWEST_CROPPED_RATIO;
  const isSharp = naturalWidth >= clientWidth * LOWEST_SHARPNESS;
  return isWide && isSharp ? "fill" : "whole";
}
