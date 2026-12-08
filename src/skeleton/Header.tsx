import { useLocation } from 'react-router';
import Grid from '@ui/Grid';
import Item from '@ui/Item';
import Skeleton from '@ui/Skeleton';

export default function () {
    const { pathname } = useLocation();
    const showRightSidebar = pathname.startsWith('/lab');

    return (
        <Grid.Template rightSide={262} className='ui-p-10'>

            <Grid.Item>
                <Item as='div' className='ui-round-1st ui-hide-md'>
                    <Skeleton repeat={5} w='92px' h='42px' hSpace={2} />
                </Item>
                <Skeleton h='42px' aspect='square' className='ui-round ui-shown-md' />
            </Grid.Item>

            <Grid.Item className='ui-items-r ui-round-1st'>
                <Skeleton repeat={5} h='42px' hSpace={1} aspect='square' />
                {showRightSidebar &&
                    <Skeleton h='42px' aspect='square' className='ui-m-1-l ui-shown-md' />
                }
            </Grid.Item>

        </Grid.Template>
    )
}