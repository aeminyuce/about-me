import Button from '@ui/Button';
import SvgIcon from '@ui/SvgIcon';

// assets
import { IconSun } from '@icon/weather/sun';
import { IconMoon } from '@icon/weather/moon';;

export default function () {
    return (
        <Button noease square ghost title='Toggle Dark Mode' className='ui-darkmode-toggle ui-round'>
            <SvgIcon type='js' src={IconMoon} opacity='half' className='ui-shown-dark' />
            <SvgIcon type='js' src={IconSun} opacity='half' className='ui-shown-light' />
        </Button>
    )
}