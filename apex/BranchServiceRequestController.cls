public with sharing class BranchServiceRequestController {

    // Retrieve recent branch service requests
    @AuraEnabled(cacheable=true)
    public static List<Branch_Service_Request__c> getRequests() {

        return [
    SELECT Id,
           Name,
           Customer_Name__c,
           Account_Number__c,
           Request_Category__c,
           Priority__c,
           Status__c,
           Request_Date__c,
           Description__c,
           Branch__c,
           OwnerId
    FROM Branch_Service_Request__c
    ORDER BY CreatedDate DESC
    LIMIT 100
    ];
    }
}