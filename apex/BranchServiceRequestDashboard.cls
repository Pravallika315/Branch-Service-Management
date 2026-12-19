public with sharing class BranchServiceRequestDashboard {

    @AuraEnabled(cacheable=true)
    public static Map<String, Integer> getRequestCounts() {

        Map<String, Integer> requestCounts =
            new Map<String, Integer>();

        for (AggregateResult result : [
            SELECT Status__c, COUNT(Id) total
            FROM Branch_Service_Request__c
            GROUP BY Status__c
        ]) {
            requestCounts.put(
                (String) result.get('Status__c'),
                (Integer) result.get('total')
            );
        }

        return requestCounts;
    }
}