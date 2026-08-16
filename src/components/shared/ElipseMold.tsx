"use client";

import React, { RefObject } from "react";

interface Props {
  borderRadius: string;
  w: string;
  Tw?: string;
  h: string;
  backgroundColor: string;
  m?: string;
  mt?: string;
  mr?: string;
  ml?: string;
  mb?: string;
  Tmt?: string;
  Tmr?: string;
  Tml?: string;
  Tmb?: string;
  id?: string;
  ref?: RefObject<HTMLDivElement>;
  opacity?: string;
  rotate?: string;
  Trotate?: string;
}

const ElipseMold: React.FC<Props> = ({
  id,
  borderRadius,
  w,
  h,
  backgroundColor,
  m,
  mt,
  mr,
  ml,
  mb,
  opacity,
  rotate,
}) => {
  return (
    <div
      id={id}
      style={{
        borderRadius,
        width: w,
        height: h,
        backgroundColor,
        margin: m,
        marginTop: mt,
        marginLeft: ml,
        marginRight: mr,
        marginBottom: mb,
        opacity: opacity || "1",
        transform: rotate ? `rotate(${rotate})` : undefined,
        position: "absolute",
        transition: "all 1.4s ease",
      }}
    />
  );
};

export default ElipseMold;
