import { LightningElement } from 'lwc';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateBranchServiceRequest extends LightningElement {

    handleSuccess(event) {

        const recordId = event.detail.id;

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Service request created successfully!',
                variant: 'success'
            })
        );

        const fields = this.template.querySelectorAll(
            'lightning-input-field'
        );

        fields.forEach(field => {
            field.reset();
        });

        console.log('Created Record ID:', recordId);
    }

    handleError(event) {

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error',
                message: event.detail.message,
                variant: 'error'
            })
        );
    }

    handleReset() {

        const fields = this.template.querySelectorAll(
            'lightning-input-field'
        );

        fields.forEach(field => {
            field.reset();
        });
    }
}