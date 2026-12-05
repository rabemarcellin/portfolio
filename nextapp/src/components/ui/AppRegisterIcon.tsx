    import icons from '@/src/lib/app-data/icons'

type Props = {
  name: string;
  className: string;
}

const AppRegisterIcon = (props: Partial<Props>) => {
    
  if(props.name) {

    if(!(props.name in icons)) {
      return <></>
    } 

    const Icon = icons[props.name as keyof typeof icons]

    return (
      <Icon {...props} />
    )
  }
  return <></>
}
export default AppRegisterIcon;
