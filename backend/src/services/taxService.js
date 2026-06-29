exports.simulateTax = (

    currentInvestment,

    additionalInvestment

) => {

    const MAX = 150000;

    const remaining =

        MAX - currentInvestment;

    const eligible = Math.min(

        remaining,

        additionalInvestment

    );

    return {

        eligible,

        estimatedSaving:

        eligible * 0.20,

        assumption:

        "20% tax slab"

    };

};