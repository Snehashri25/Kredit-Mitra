/*
 * SPDX-License-Identifier: Apache-2.0
 */

// FIX: Add explicit import for Buffer to resolve 'Cannot find name' TypeScript error.
import { Buffer } from 'buffer';
import { Context, Contract, Info, Returns, Transaction } from 'fabric-contract-api';

@Info({title: 'AuditTrailContract', description: 'Smart contract for logging audit trail data'})
export class AuditTrailContract extends Contract {

    @Transaction()
    public async InitLedger(ctx: Context): Promise<void> {
        console.info('============= START : Initialize Ledger ===========');
        // No initial data needed for this audit trail
        console.info('============= END : Initialize Ledger ===========');
    }

    @Transaction()
    public async LogCreditScore(ctx: Context, applicationId: string, userId: string, score: number, details: string): Promise<void> {
        console.info(`Logging score for Application ID: ${applicationId}`);

        const auditLog = {
            docType: 'AuditLog',
            applicationId,
            userId,
            score,
            details,
            timestamp: new Date().toISOString(),
            transactionId: ctx.stub.getTxID(),
        };

        // Use a composite key to make logs searchable by application ID
        const compositeKey = ctx.stub.createCompositeKey('AuditLog', [applicationId, auditLog.timestamp]);
        
        await ctx.stub.putState(compositeKey, Buffer.from(JSON.stringify(auditLog)));
        console.info(`Audit log for ${applicationId} has been written to the ledger`);
    }

    @Transaction(false)
    @Returns('string')
    public async GetAuditHistoryForApplication(ctx: Context, applicationId: string): Promise<string> {
        const allResults = [];
        // The iterator will query all logs associated with the given application ID
        const iterator = await ctx.stub.getStateByPartialCompositeKey('AuditLog', [applicationId]);
        let result = await iterator.next();
        while (!result.done) {
            const strValue = Buffer.from(result.value.value.toString()).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                record = strValue;
            }
            allResults.push(record);
            result = await iterator.next();
        }
        return JSON.stringify(allResults);
    }
}
