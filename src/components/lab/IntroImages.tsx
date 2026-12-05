import Button from '@ui/Button';
import Grid from '@ui/Grid';
import Image from '@ui/Image';

// misc
import { useStoreContext } from '@stores/StoreContext';
import type { IntroImagesProps } from '@models/Lab';

export default function IntroImages() {
    const { api } = useStoreContext();

    return (
        <Grid.Template size={{ rows: 4, cols: 7 }} xs={{ rows: 7, cols: 4 }} gap='sm'
        className='images ui-item-c ui-p-30-t ui-m-30-v ui-round-1st ui-shadow-1st ui-hover-shadow-1st ui-hover-scale-more-1st ui-ease-1st-layout'>

            {api?.lab?.intro?.images?.map((item: IntroImagesProps) => (
                <Button key={item.img} noease nostyle href={`https://dribbble.com/shots/${item.url}`} target='_blank'>
                    <Image lazy fluid='all' src={`lab/aeminyuce-${item.img}`} aspect='landscape' />
                </Button>
            ))}

        </Grid.Template>
    )
}