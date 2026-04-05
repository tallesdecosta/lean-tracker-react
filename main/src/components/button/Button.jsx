import './Button.css'

function Button({text, type}) {

    let buttonClass = 'button-default';

    if (type == "primary")
    {

        buttonClass = 'button-primary';

    } else if (type == "secondary")
    {

        buttonClass = 'button-secondary';

    }

    return (
        <button className={buttonClass}>
            {text}
        </button>
    )

}

export default Button
