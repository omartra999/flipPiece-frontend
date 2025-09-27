export const heroQuery = `*[_type == "hero"][0]{
    logo {
        asset->{
            url
        }
    },
    gif {
        asset->{
            url
        }
    },
    style {
        font,
        backgroundColor {
            hex
        },
        textColor {
            hex
        },
        primaryColor {
            hex
        },
        secondaryColor {
            hex
        }
    }
}`;