import { AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react'
import EvidenceSlide from './EvidenceSlide'
import badImg from '../images/bad.png'
import goodImg from '../images/good.png'
import inconsistentImg from '../images/inconsistent.png'

export function SlideBefore() {
  return (
    <EvidenceSlide
      pretitle={{
        heading: 'See it in Process Explorer.',
        sub: 'Default Windows configuration. Watch what CTFMON does on every keystroke you make on the desktop.'
      }}
      badge="01 / BEFORE"
      badgeTone="warn"
      icon={AlertTriangle}
      title="CTFMON.EXE is intercepting every keystroke."
      sub="Process Explorer, default Windows configuration."
      img={badImg}
      points={[
        {
          emph: 'CTFMON.EXE',
          body: 'shows constant context switch activity. The red arrow points at CSwitch Delta values that climb every time you press a key on the desktop.',
        },
        {
          emph: 'DWM.EXE',
          body: 'is also doing work, as it should. The green arrows on DWM and CSRSS show the parts of Windows that are supposed to handle this.',
        },
        {
          emph: 'The problem',
          body: 'CTFMON does not need to be in this list at all. It is intercepting input that DWM is fully capable of handling on its own.',
        },
      ]}
      takeaway="A 25-year-old leftover process is sitting on the input path of every key you press."
      takeawayTone="warn"
    />
  )
}

export function SlideAfter() {
  return (
    <EvidenceSlide
      pretitle={{
        heading: 'Proof the tweak works.',
        sub: 'Same Process Explorer, after applying the registry tweak. CTFMON is still in the process tree but now sits idle.'
      }}
      badge="02 / AFTER"
      badgeTone="acid"
      icon={CheckCircle2}
      title="CTFMON.EXE is dormant. Everything still works."
      sub="Same Process Explorer, after applying the registry tweaks."
      img={goodImg}
      points={[
        {
          emph: 'CTFMON.EXE',
          body: 'is still in the process tree but its context switch activity has dropped to near zero. The green arrow shows it sitting idle while you type.',
        },
        {
          emph: 'DWM.EXE',
          body: 'picked up the load with no fanfare. Input still gets to your apps. Nothing breaks.',
        },
        {
          emph: 'TSF still works',
          body: 'because apps load MSCTF.DLL into their own process and call its APIs directly. They never needed CTFMON to translate.',
        },
      ]}
      takeaway="The watchdog is asleep. The work is being done by the parts of Windows that should have been doing it all along."
      takeawayTone="acid"
    />
  )
}

export function SlideInconsistent() {
  return (
    <EvidenceSlide
      pretitle={{
        heading: 'Where it gets interesting.',
        sub: 'Some games escape CTFMON. Some never do. The rule for which is which makes no sense.'
      }}
      badge="03 / WHERE IT GETS INTERESTING"
      badgeTone="blood"
      icon={HelpCircle}
      title="Some games escape CTFMON. Some never do."
      sub="And the rule for which is which makes no sense."
      img={inconsistentImg}
      points={[
        {
          emph: 'Overwatch',
          body: 'is fairly consistent across restarts. CTFMON usually stays quiet during play. Some optimization in the rendering chain seems to bypass it.',
        },
        {
          emph: 'Borderless vs fullscreen',
          body: 'sometimes flips the behavior. Switching modes can make CTFMON go quiet in some games. In others, it has no effect at all.',
        },
        {
          emph: 'Counter-Strike 2',
          body: 'shown above. The most popular shooter in the world. CTFMON tracks input regardless of fullscreen, windowed, or borderless. Nothing in-game disables it.',
        },
        {
          emph: 'The only fix',
          body: 'for games like CS2 is the registry tweak. There is no in-game setting and no display mode that gets CTFMON out of the input path.',
        },
      ]}
      takeaway="There is no documented logic explaining when CTFMON yields and when it does not. That inconsistency is itself the problem."
      takeawayTone="blood"
    />
  )
}
