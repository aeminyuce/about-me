import Item from '@ui/Item';
import SvgIcon from '@ui/SvgIcon';

// misc
import { useStoreContext } from '@stores/StoreContext';

// assets
import { IconSoundwave } from '@icon/media/soundwave';

export const LeadText = () => {
    const { api } = useStoreContext();

    return (
        <Item as='div' className='ui-p-30 ui-sm-no-p ui-theme-yellowOrange ui-text'>
            <Item as='p' className='ui-font-xl ui-font-relax ui-m-25-b'>
                {api?.lab?.intro?.leadText}
            </Item>
            <SvgIcon type='js' src={IconSoundwave} size='xxl' className='ui-m-30-v' />
        </Item>
    )
}

export const Paragraphs = () => {
    const { api } = useStoreContext();
    const intro = api?.lab?.intro;

    return (
        <Item as='p' className='ui-font-lg ui-font-relax ui-p-30-h ui-sm-no-p-h ui-m-30-h'>
            {intro?.textPart1}
            <br /><br />
            {intro?.textPart2}
            <br /><br />
            {intro?.textPart3}
        </Item>
    )
}