import Button from '@ui/Button';
import Item from '@ui/Item';
import SvgIcon from '@ui/SvgIcon';

// misc
import { useStoreContext } from '@stores/StoreContext';
import type { HeaderLinksProps } from '@models/Page';
import { showGetInTouch } from '@helpers/General'

// assets
import { IconHeart } from '@icon/general/heart';

export default function () {
    const { api } = useStoreContext();

    return (
        <Item as='nav' aria-label='Main site navigation' className='ui-hide-md'>
            <Button.Wrapper as='span' gap={2} ease='1st' alignItems='l' className='ui-sidebar-add-l ui-round-1st'>

                {api?.header?.headerLinks?.map((item: HeaderLinksProps) => {
                    const isModal = item.modal ? () => showGetInTouch() : undefined;

                    return (
                        <Button key={item.name} ghost noease gap={5} alignItems='l' to={item.to} data={{ 'close': String(item.modal) }} onClick={isModal} className='ui-md-no-m'>
                            {item.to === '/icons' &&
                                <>
                                I<SvgIcon type='js' src={IconHeart} size='xs' opacity='no' className='love-icon' />
                                </>
                            }
                            {item.name}
                        </Button>
                    )
                })}

            </Button.Wrapper>
        </Item>
    )
}