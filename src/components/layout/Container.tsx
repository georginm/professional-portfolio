type ContainerProps = Readonly<{
  children: React.ReactNode
}>

export default function Container({ children }: ContainerProps): React.ReactNode {
  return (
    <div
      className="w-full px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
    >
      <div className="mx-auto max-w-[var(--content-max-width)]">
        {children}
      </div>
    </div>
    
  )
}