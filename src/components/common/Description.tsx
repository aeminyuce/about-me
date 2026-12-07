import Item from '@ui/Item';

// misc
import type { DescriptionProps } from '@models/Page';

export default function (props: DescriptionProps) {
    const { children } = props;

    return (
        <Item as='p' className='description ui-color-black-50 ui-font-lg ui-font-relax ui-m-10-b'>
            {children}
        </Item>
    )
}
