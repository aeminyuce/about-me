import Item from '@ui/Item';

// misc
import { useStoreContext } from '@stores/StoreContext';
import IconsSkeleton from '@skeleton/Icons';
import MyAvatar from '@components/common/MyAvatar';
import Title from '@components/icons/Title';
import Images from '@components/icons/Images';
import Texts from '@components/icons/Texts';
import SizeChanger from '@components/icons/SizeChanger';
import List from '@components/icons/List';

// assets
import iconsList from 'uilab-icons/icons-list.json';

// styles
import '@assets/icons.css';

export default function () {
    const { api } = useStoreContext();

    const icons = api?.icons;
    const info = icons?.info;

    if (!icons) return <IconsSkeleton />

    return (
        <Item as='div' className='ui-items-c ui-p-30-v ui-sm-no-p-v'>
            {info?.title &&
                <>
                <MyAvatar />
                <Title />
                </>
            }
            {(info?.image1 || info?.image2) && <Images />}
            {(info?.text || info?.sizeChangerSuffix || info?.sizeChangerPrefix) &&
                <Texts iconsList={iconsList} />
            }
            {icons?.sizes && <SizeChanger />}
            {(info?.iconsSuffix) && <List iconsList={iconsList} />}
        </Item>
    )
}