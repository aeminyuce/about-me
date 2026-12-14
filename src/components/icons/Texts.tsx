import Item from '@ui/Item'

// misc
import { useStoreContext } from '@stores/StoreContext';
import type { IconsListProps } from '@models/Icons';

export default function (props: Record<string, any>) {
    const { api } = useStoreContext();
    const { iconsList } = props;

    const info = api?.icons?.info;

    // get total icons length
    let totalLength = 0;

    iconsList.map((item: IconsListProps) => {
        totalLength += item.length;
    });

    return (
        <>
        <Item as='p' className='ui-font-xl ui-font-relax ui-m-25-b ui-theme-greenYellow ui-text'>
            {info?.text}
        </Item>
        <Item as='div' className='ui-font-lg ui-opacity-half ui-m-20-b'>
            {info?.sizeChangerPrefix} {totalLength} {info?.sizeChangerSuffix}
        </Item>
        </>
    )
}