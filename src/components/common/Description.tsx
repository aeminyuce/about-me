import Grid from '@ui/Grid';
import Item from '@ui/Item';

// misc
import type { DescriptionProps } from '@models/Page';

export default function (props: DescriptionProps) {
    const { children } = props;

    return (
        <Grid.Template lg={{ cols: 6 }}>
            <Grid.Item lg={{ xStart: 1, xEnd: 6 }}>
                <Item as='p' className='ui-color-black-50 ui-font-lg ui-font-relax ui-m-10-b'>
                    {children}
                </Item>
            </Grid.Item>
        </Grid.Template>
    )
}
