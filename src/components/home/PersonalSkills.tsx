import Button from '@ui/Button';
import Item from '@ui/Item';

// misc
import { useStoreContext } from '@stores/StoreContext';

export default function () {
    const { api } = useStoreContext();

    return (
        <Item as='div' className='ui-m-25-b ui-m-20-t ui-round-1st'>

            {api?.home?.aboutMe?.personalSkills?.map((name: string) => (
                <Button noease as='span' size='xs' key={name} className='ui-m-1'>
                    {name}
                </Button>
            ))}

        </Item>
    )
}