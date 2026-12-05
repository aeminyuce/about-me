import Grid from '@ui/Grid';
import Image from '@ui/Image';

// misc
import { useStoreContext } from '@stores/StoreContext';

export default function () {
    const { api } = useStoreContext();
    const info = api?.icons?.info;

    return (
        <Grid.Template size={{ cols: 2 }} fluid='xs' className='iconslist-images ui-item-c ui-m-20-b ui-squircle-1st ui-shadow-lg-1st'>
            <Image fluid='all' fetchPriority='high' src={info?.image1} aspect='square' />
            <Image fluid='all' fetchPriority='high' src={info?.image2} aspect='square' />
        </Grid.Template>
    )
}