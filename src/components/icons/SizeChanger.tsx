import Button from '@ui/Button';
import Grid from '@ui/Grid';

// misc
import { useStoreContext } from '@stores/StoreContext';
import type { SizeListProps } from '@models/Icons';
import { changeIconsSize } from '@helpers/Icons';

export default function () {
    const { api } = useStoreContext();

    return (
        <Grid.Template size={{ cols: 6 }} fluid='md'>
            <Grid.Item pos={{ xStart: 3, xEnd: 5 }}>
                <Button.Wrapper type='holder' gap={2} ease='1st' className='iconslist-tabs ui-round-1st ui-theme-purpleBlue'>

                    {api?.icons?.sizes?.map((item: SizeListProps) => {
                        const classes = item.size === 'xl' ? ' ui-fill-dark-100' : undefined;

                        return (
                            <Button key={item.name} noease className={classes} data={{ 'size': item.size  }} onClick={() => changeIconsSize(item.size)}>
                                {item.name}
                            </Button>
                        )
                    })}

                </Button.Wrapper>
            </Grid.Item>
        </Grid.Template>
    )
}