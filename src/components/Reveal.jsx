// 进场动画统一由 GSAP（src/motion.js）接管：
// 这里只提供 .rv 容器与初始隐藏状态，滚动触发后由 ScrollTrigger.batch 归位。
export default function Reveal({ children, className = '' }) {
  return <div className={`rv ${className}`}>{children}</div>
}
