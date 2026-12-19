import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

import getRequests
    from '@salesforce/apex/BranchServiceRequestController.getRequests';

export default class BranchServiceRequestList extends NavigationMixin(LightningElement) {

    requests = [];
    error;
    isLoading = true;
    isRefreshing = false;

    wiredRequestsResult;

    searchKey = '';
    selectedStatus = 'All';
    selectedPriority = 'All';

    // Status filter options
    statusOptions = [
        { label: 'All', value: 'All' },
        { label: 'New', value: 'New' },
        { label: 'Pending', value: 'Pending' },
        { label: 'In Progress', value: 'In Progress' },
        { label: 'Resolved', value: 'Resolved' }
    ];

    // Priority filter options
    priorityOptions = [
        { label: 'All', value: 'All' },
        { label: 'Low', value: 'Low' },
        { label: 'Medium', value: 'Medium' },
        { label: 'High', value: 'High' },
        { label: 'Critical', value: 'Critical' }
    ];

    // Table columns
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
            type: 'text',
            cellAttributes: {
                class: { fieldName: 'priorityClass' },
                iconName: { fieldName: 'priorityIcon' },
                iconPosition: 'left'
            }
        },
        {
            label: 'Status',
            fieldName: 'Status__c',
            type: 'text',
            cellAttributes: {
                class: { fieldName: 'statusClass' },
                iconName: { fieldName: 'statusIcon' },
                iconPosition: 'left'
            }
        },
        {
            type: 'button',
            typeAttributes: {
                label: 'View',
                name: 'view',
                variant: 'brand'
            }
        }
    ];

    // Retrieve records from Apex
    @wire(getRequests)
    wiredRequests(result) {

        this.wiredRequestsResult = result;

        const { data, error } = result;

        this.isLoading = false;

        if (data) {

            this.requests = data.map(request => {

                let statusClass = '';
                let statusIcon = '';

                let priorityClass = '';
                let priorityIcon = '';

                // Status indicators
                switch (request.Status__c) {

                    case 'New':
                        statusClass = 'slds-text-color_default';
                        statusIcon = 'utility:add';
                        break;

                    case 'Pending':
                        statusClass = 'slds-text-color_weak';
                        statusIcon = 'utility:clock';
                        break;

                    case 'In Progress':
                        statusClass = 'slds-text-color_warning';
                        statusIcon = 'utility:sync';
                        break;

                    case 'Resolved':
                        statusClass = 'slds-text-color_success';
                        statusIcon = 'utility:success';
                        break;

                    default:
                        statusClass = 'slds-text-color_default';
                }

                // Priority indicators
                switch (request.Priority__c) {

                    case 'Low':
                        priorityClass = 'slds-text-color_success';
                        priorityIcon = 'utility:arrowdown';
                        break;

                    case 'Medium':
                        priorityClass = 'slds-text-color_default';
                        priorityIcon = 'utility:dash';
                        break;

                    case 'High':
                        priorityClass = 'slds-text-color_warning';
                        priorityIcon = 'utility:arrowup';
                        break;

                    case 'Critical':
                        priorityClass = 'slds-text-color_error';
                        priorityIcon = 'utility:warning';
                        break;

                    default:
                        priorityClass = 'slds-text-color_default';
                }

                return {
                    ...request,
                    statusClass,
                    statusIcon,
                    priorityClass,
                    priorityIcon
                };
            });

            this.error = undefined;

        } else if (error) {

            this.requests = [];
            this.error = error;

            console.error('Error loading requests:', error);
        }
    }

    // Refresh requests
    async handleRefresh() {

        if (!this.wiredRequestsResult) {
            return;
        }

        this.isRefreshing = true;

        try {

            await refreshApex(this.wiredRequestsResult);

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Service requests refreshed successfully.',
                    variant: 'success'
                })
            );

        } catch (error) {

            console.error('Refresh error:', error);

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Refresh Failed',
                    message: 'Unable to refresh service requests.',
                    variant: 'error'
                })
            );

        } finally {

            this.isRefreshing = false;
        }
    }

    // Search input
    handleSearch(event) {
        this.searchKey = event.target.value.toLowerCase();
    }

    // Status filter
    handleStatusChange(event) {
        this.selectedStatus = event.detail.value;
    }

    // Priority filter
    handlePriorityChange(event) {
        this.selectedPriority = event.detail.value;
    }

    // Filter records
    get filteredRequests() {

        return this.requests.filter(request => {

            const matchesSearch =
                !this.searchKey ||
                (request.Name || '').toLowerCase().includes(this.searchKey) ||
                (request.Customer_Name__c || '').toLowerCase().includes(this.searchKey);

            const matchesStatus =
                this.selectedStatus === 'All' ||
                request.Status__c === this.selectedStatus;

            const matchesPriority =
                this.selectedPriority === 'All' ||
                request.Priority__c === this.selectedPriority;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }

    // Check whether records exist
    get hasRequests() {
        return this.filteredRequests.length > 0;
    }

    // Open selected record
    handleRowAction(event) {

        const actionName = event.detail.action.name;
        const row = event.detail.row;

        if (actionName === 'view') {

            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: row.Id,
                    objectApiName: 'Branch_Service_Request__c',
                    actionName: 'view'
                }
            });
        }
    }
}
