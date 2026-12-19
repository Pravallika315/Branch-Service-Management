import { LightningElement, wire } from 'lwc';

import getRequests
    from '@salesforce/apex/BranchServiceRequestController.getRequests';

export default class BranchServiceDashboard extends LightningElement {

    requests = [];

    columns = [
        {
            label: 'Request Number',
            fieldName: 'Name',
            type: 'text'
        },
        {
            label: 'Customer Name',
            fieldName: 'Customer_Name__c',
            type: 'text'
        },
        {
            label: 'Category',
            fieldName: 'Request_Category__c',
            type: 'text'
        },
        {
            label: 'Priority',
            fieldName: 'Priority__c',
            type: 'text'
        },
        {
            label: 'Status',
            fieldName: 'Status__c',
            type: 'text'
        }
    ];

    @wire(getRequests)
    wiredRequests({ data, error }) {

        if (data) {
            this.requests = data;
        }

        else if (error) {
            console.error('Error retrieving requests:', error);
        }
    }

    get totalRequests() {
        return this.requests.length;
    }

    get newRequests() {
        return this.requests.filter(
            request => request.Status__c === 'New'
        ).length;
    }

    get inProgressRequests() {
        return this.requests.filter(
            request => request.Status__c === 'In Progress'
        ).length;
    }

    get resolvedRequests() {
        return this.requests.filter(
            request => request.Status__c === 'Resolved'
        ).length;
    }
}