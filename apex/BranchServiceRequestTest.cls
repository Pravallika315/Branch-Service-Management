@isTest
private class BranchServiceRequestTest {

    @testSetup
    static void createTestData() {

        Branch_Service_Request__c request =
            new Branch_Service_Request__c(
                Customer_Name__c = 'Rahul',
                Account_Number__c = 'XXXX1007',
                Request_Category__c = 'Debit/Credit Card',
                Priority__c = 'Low',
                Status__c = 'New',
                Description__c = 'Card service request'
            );

        insert request;
    }

    @isTest
    static void testGetRequests() {

        Test.startTest();

        List<Branch_Service_Request__c> requests =
            BranchServiceRequestController.getRequests();

        Test.stopTest();

        System.assertEquals(1, requests.size());
    }

    @isTest
    static void testDashboardCounts() {

        Test.startTest();

        Map<String, Integer> counts =
            BranchServiceRequestDashboard.getRequestCounts();

        Test.stopTest();

        System.assert(counts.containsKey('New'));
        System.assertEquals(1, counts.get('New'));
    }

    @isTest
    static void testRequestDateTrigger() {

        Branch_Service_Request__c request =
            new Branch_Service_Request__c(
                Customer_Name__c = 'Priya',
                Account_Number__c = 'XXXX2001',
                Request_Category__c = 'Debit/Credit Card',
                Priority__c = 'Low',
                Status__c = 'New'
            );

        Test.startTest();
        insert request;
        Test.stopTest();

        Branch_Service_Request__c savedRequest = [
            SELECT Request_Date__c
            FROM Branch_Service_Request__c
            WHERE Id = :request.Id
        ];

        System.assertEquals(Date.today(), savedRequest.Request_Date__c);
    }
    @isTest
static void testRequestDateOnInsert() {

    Branch_Service_Request__c request =
        new Branch_Service_Request__c(
            Customer_Name__c = 'Test Customer Insert',
            Account_Number__c = 'XXXX1001',
            Request_Category__c = 'Debit/Credit Card',
            Priority__c = 'Low',
            Status__c = 'New',
            Description__c = 'Testing insert trigger'
        );

    Test.startTest();
    insert request;
    Test.stopTest();

    Branch_Service_Request__c insertedRequest = [
        SELECT Id, Request_Date__c
        FROM Branch_Service_Request__c
        WHERE Id = :request.Id
    ];

    System.assertEquals(
        Date.today(),
        insertedRequest.Request_Date__c,
        'Request Date should automatically be populated during insert.'
    );
}
@isTest
static void testRequestDateOnUpdate() {

    Branch_Service_Request__c request =
        new Branch_Service_Request__c(
            Customer_Name__c = 'Test Customer Update',
            Account_Number__c = 'XXXX1002',
            Request_Category__c = 'Debit/Credit Card',
            Priority__c = 'Low',
            Status__c = 'New',
            Description__c = 'Testing update trigger',
            Request_Date__c = Date.today()
        );

    insert request;

    // Make the Request Date blank
    request.Request_Date__c = null;

    Test.startTest();
    update request;
    Test.stopTest();

    Branch_Service_Request__c updatedRequest = [
        SELECT Id, Request_Date__c
        FROM Branch_Service_Request__c
        WHERE Id = :request.Id
    ];

    System.assertEquals(
        Date.today(),
        updatedRequest.Request_Date__c,
        'Request Date should automatically be populated during update.'
    );
}
@isTest
static void testDefaultStatusOnInsert() {

    Branch_Service_Request__c request =
        new Branch_Service_Request__c(
            Customer_Name__c = 'Status Test Customer',
            Account_Number__c = 'XXXX1003',
            Request_Category__c = 'Debit/Credit Card',
            Priority__c = 'Low',
            Description__c = 'Testing default status'
        );

    // Status is intentionally left blank

    Test.startTest();
    insert request;
    Test.stopTest();

    Branch_Service_Request__c insertedRequest = [
        SELECT Id, Status__c
        FROM Branch_Service_Request__c
        WHERE Id = :request.Id
    ];

    System.assertEquals(
        'New',
        insertedRequest.Status__c,
        'Default status should be New.'
    );
}
}