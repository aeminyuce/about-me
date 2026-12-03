import Grid from '@ui/Grid';
import Image from '@ui/Image';
import Item from '@ui/Item';
import Modal from '@ui/Modal';

// misc
import { useStoreContext } from '@stores/StoreContext';

export default function () {
    const { api } = useStoreContext();
    const getInTouch = api?.header?.getInTouch;

    if (getInTouch) return (
        <Modal id='getInTouchModal'>
            <Modal.Container>

                <Grid.Template leftSide={133} gap='no'>
                    <Item as='div' className='ui-p-10'>
                        <Image lazy fetchPriority='low' fluid='all' src={getInTouch?.qrCodeImage} aspect='square' />
                    </Item>
                    <Item as='div' className='ui-p-10'>
                        <Item as='b' className='ui-font-xl'>{getInTouch?.title}</Item>
                        <Item as='p' className='ui-m-10-t'>
                            {getInTouch?.messageStart}
                            <Item as='b'>{getInTouch?.messageHighlight}</Item>
                            {getInTouch?.messageEnd}
                        </Item>
                    </Item>
                </Grid.Template>

            </Modal.Container>
        </Modal>
    )
}