import axios from 'axios';

export const addRecord = async (dataToBeInsertedAtTheEnd) => {
    try {
        const afterTryAddRecordVar = await axios.post('http://localhost:3000/records', dataToBeInsertedAtTheEnd)
        console.log('utility/addRecord :- ', afterTryAddRecordVar.data);
    } catch (e) {
        console.log('ERROR ', e);
    }
}

export const readRecords = async () => {
    try {
        const afterTryReadRecordsVar = await axios.get('http://localhost:3000/records')
        console.log('utility/readRecords :- type ', typeof afterTryReadRecordsVar.data);
        console.log('utility/readRecords :- ', afterTryReadRecordsVar.data);

        return afterTryReadRecordsVar
    } catch (e) {
        console.log('ERROR ', e);
    }
}

export const updateRecord = async (idTOUpdateAt, newRecordToPatchVar) => {
    try {
        if (idTOUpdateAt) {
            const afterTryUpdateRecordVar = await axios.patch('http://localhost:3000/records/' + idTOUpdateAt, newRecordToPatchVar)
            console.log('utility/readRecords :- ', afterTryUpdateRecordVar.data);
        } else {
            console.log('id not find to update');

        }
    } catch (e) {
        console.log('ERROR ', e);
    }
}


export const deleteRecord = async (idToDelete) => {
    try {
        if (idToDelete) {
            const afterTryUpdateRecordVar = await axios.delete('http://localhost:3000/records/' + idToDelete)
            console.log('utility/deleteRecords :- ', afterTryUpdateRecordVar.data);
        } else {
            console.log('id not find to delete');
        }
    } catch (e) {
        console.log('ERROR ', e);
    }
}


export const deleteRecords = async (idsToDeletes) => {
    try {

        // const deletedRecords = afterTryReadRecordsVar.data.filter(element => !idsToDeletes.includes(element.id))

        idsToDeletes.map(
            (e) => {
                axios.delete(`http://localhost:3000/records/${e}`)
            }
        )

        // afterTryReadRecordsVar.data.foreach(element => {
        //     if (idsToDeletes.includes(element.id)) {
        //         deleteRecord(element.id);
        //     }
        // })


        // if (idToDelete) {
        //     const afterTryUpdateRecordVar = await axios.delete('http://localhost:3000/records/' + idToDelete)
        //     console.log('utility/deleteRecords :- ', afterTryUpdateRecordVar.data);
        // } else {
        //     console.log('id not find to delete');

        // }
    } catch (e) {
        console.log('ERROR ', e);
    }
}