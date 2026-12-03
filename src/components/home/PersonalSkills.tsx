import Button from '@ui/Button';
import Grid from '@ui/Grid';

// misc
import { useStoreContext } from '@stores/StoreContext';

export default function () {
    const { api } = useStoreContext();

    return (
        <Grid.Template size={{ cols: 6 }} sm={{ cols: 1 }} fluid='sm' className='ui-m-25-b ui-m-20-t'>
            <Grid.Item pos={{ xStart: 1, xEnd: 5 }} className='ui-round-1st'>

                {api?.home?.aboutMe?.personalSkills?.map((name: string) => (
                    <Button noease as='span' size='xs' key={name} className='ui-m-1'>
                        {name}
                    </Button>
                ))}

            </Grid.Item>
        </Grid.Template>
    )
}