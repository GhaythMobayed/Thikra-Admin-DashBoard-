
const numberFormat1 = new Intl.NumberFormat("en-US");

const UtilNumber = {
    formatDouble: (value) => {
        if (isNaN(value)) {
            return '';
        }
        try {
            return numberFormat1.format(value);
        } catch (error) {
            // console.log('error on Format Double ', error);
        }
        return value
    },

    formatRound: (value) => {
        if (isNaN(value)) {
            return '';
        }
        try {
            return Math.round(value * 100) / 100;
        } catch (error) {
            // console.log('error on Format Double ', error);
        }
        return value
    },
    formatRoundTop: (value) => {
        if (isNaN(value)) {
            return '';
        }
        try {
            if(value < 1){
                return Math.round(value *10 )/10;

            }else{
                return Math.round(value);

            }
        } catch (error) {
        }
        return value
    },
    roundDown: (value) => {
        if (isNaN(value)) {
            return '';
        }
        try {
            return Math.floor(value);
        } catch (error) {
        }
        return value;
    },
}

export default UtilNumber;