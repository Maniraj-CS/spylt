import type React from "react"


type IClipPathTitle = {
  title:string,
  color:string,
  bg:string,
  ClassName:string,
  borderColor:string
}

const ClipPathTitle : React.FC<IClipPathTitle> = ({
  title,
  color,
  bg,
  ClassName,
  borderColor
}) => {
  return (
    <div className="general-title">
      <div style={{
        borderColor: borderColor,
        clipPath:"polygon(50% 0, 50% 0, 50% 100%, 50% 100%)"
      }} 
      className={`${ClassName} border-[.5vw] text-nowrap opacity-0`}
      >
        <div 
        style={{
          backgroundColor:bg
        }}
        className="pb-5 md:px-14 px-3 md:pt-0 pt-3">
          <h2 style={{
            color:color
          }}>{title}</h2>
        </div>
      </div>
    </div>
  )
}

export default ClipPathTitle
