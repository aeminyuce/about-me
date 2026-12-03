import Grid from '@ui/Grid';
import Item from '@ui/Item';

// misc
import { useStoreContext } from '@stores/StoreContext';

export default function () {
    const { api } = useStoreContext();

    return (
        <Grid.Template size={{ cols: 6 }} fluid='md'>
            <Grid.Item pos={{ xStart: 2, xEnd: 6 }} className='ui-m-30-v ui-items-c'>
                <Item as='p' className='ui-font-lead ui-color-black-25 ui-font-relax'>
                    {api?.home?.aboutMe?.myFocus}
                </Item>
            </Grid.Item>
        </Grid.Template>
    )
}