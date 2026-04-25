import logo from '@/assets/logo.png'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export const AuthorButton = () => {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip defaultOpen>
        <TooltipTrigger>
          <Avatar className="h-8 w-8 shadow-lg" onClick={() => window.open('https://lexiflow.ccwu.cc', '_blank')}>
            <AvatarImage src={logo} alt="LexiFlow Homepage" />
            <AvatarFallback>L</AvatarFallback>
          </Avatar>
        </TooltipTrigger>
        <TooltipContent className="cursor-pointer" onClick={() => window.open('https://lexiflow.ccwu.cc', '_blank')}>
          <p>LexiFlow - 为键盘工作者设计的单词记忆与英语肌肉记忆锻炼软件 ❤️</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
