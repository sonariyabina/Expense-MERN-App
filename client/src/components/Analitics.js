import React from 'react'
import { Progress } from 'antd'
import 'antd/dist/reset.css';

const Analitics = ({ alltransaction }) => {
    //category
    const categories = [
        'salary',
        'tip',
        'project',
        'food',
        'movie',
        'bills',
        'medical',
        'fee',
        'tax']

    //total transaction

    const totalTransaction = alltransaction.length

    const totalIncomeTransactions = alltransaction.filter(
        transaction => transaction.type === 'income'
    );

    const totalExpenseTransactions = alltransaction.filter(
        transaction => transaction.type === 'expense'
    );

    const totalIncomePercent =
        totalTransaction > 0
            ? (totalIncomeTransactions.length / totalTransaction) * 100
            : 0;

    const totalExpensePercent =
        totalTransaction > 0
            ? (totalExpenseTransactions.length / totalTransaction) * 100
            : 0;

    //total turnover
    const totalTurnover = alltransaction.reduce(
        (acc, transaction) => acc + Number(transaction.amount),
        0
    );

    const totalIncomeTurnover = alltransaction
        .filter(transaction => transaction.type === 'income')
        .reduce((acc, transaction) => acc + Number(transaction.amount), 0);

    const totalExpenseTurnover = alltransaction
        .filter(transaction => transaction.type === 'expense')
        .reduce((acc, transaction) => acc + Number(transaction.amount), 0);

    const totalIncomeTurnoverPercent =
        totalTurnover > 0
            ? (totalIncomeTurnover / totalTurnover) * 100
            : 0;

    const totalExpenseTurnoverPercent =
        totalTurnover > 0
            ? (totalExpenseTurnover / totalTurnover) * 100
            : 0;

    return (
        <>
            <div className='row mt-3'>
                <div className='col-md-6'>
                    <div className='card analytics-card'>
                        <div className='card-header'>
                            Total Transaction : {totalTransaction}
                        </div>

                        <div className='card-body'>
                            <h5 className='text-success'>Income : {totalIncomeTransactions.length} </h5>
                            <h5 className='text-danger'>Expense : {totalExpenseTransactions.length} </h5>
                            <div>
                                <Progress type='circle'
                                    strokeColor={'green'}
                                    className='mx-2'
                                    percent={totalIncomePercent.toFixed(0)} />

                                <Progress type='circle'
                                    strokeColor={'red'}
                                    className='mx-2'
                                    percent={totalExpensePercent.toFixed(0)} />
                            </div>
                        </div>
                    </div>
                </div>

                
                <div className='col-md-6'>
                    <div className='card analytics-card'>
                        <div className='card-header'>
                            Total Turnover : {totalTurnover}
                        </div>

                        <div className='card-body'>
                            <h5 className='text-success'>Income : {totalIncomeTurnover} </h5>
                            <h5 className='text-danger'>Expense : {totalExpenseTurnover} </h5>
                            <div>
                                <Progress
                                    type="circle"
                                    strokeColor={'green'}
                                    className='mx-2'
                                    percent={Number(totalIncomeTurnoverPercent.toFixed(0))}
                                />


                                <Progress
                                    type="circle"
                                    strokeColor={'red'}
                                    className='mx-2'
                                    percent={Number(totalExpenseTurnoverPercent.toFixed(0))}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

           <div className='row mt-3'>
            <div className='col-md-6'>
                <h4 className='analytics-heading bg-peach text-white'>Category Wise Income</h4>

                {categories.map((category) => {
                    const amount = alltransaction
                        .filter(
                            (transaction) =>
                                transaction.type === 'income' &&
                                transaction.category === category
                        )
                        .reduce((acc, transaction) => acc + transaction.amount, 0);

                    return (
                        amount > 0 && (
                            <div className='card category-card' key={category}>
                                <div className='card-body'>
                                    <h5>
                                        {category} (
                                        {totalIncomeTurnover > 0
                                            ? ((amount / totalIncomeTurnover) * 100).toFixed(0)
                                            : 0}
                                        %)
                                    </h5>

                                    <Progress
                                        strokeColor="#6c63ff"
                                        percent={
                                            totalIncomeTurnover > 0
                                                ? Number(
                                                    ((amount / totalIncomeTurnover) * 100).toFixed(0)
                                                )
                                                : 0
                                        }
                                    />
                                </div>
                            </div>
                        )
                    );
                })}
            </div>
            

            <div className='col-md-6'>
                <h4 className='analytics-heading bg-peach text-white'>Category Wise Expense</h4>

                {categories.map((category) => {
                    const amount = alltransaction
                        .filter(
                            (transaction) =>
                                transaction.type === 'expense' &&
                                transaction.category === category
                        )
                        .reduce((acc, transaction) => acc + transaction.amount, 0);

                    return (
                        amount > 0 && (
                            <div className='card category-card' key={category}>
                                <div className='card-body'>
                                    <h5>
                                        {category} (
                                        {totalExpenseTurnover > 0
                                            ? ((amount / totalExpenseTurnover) * 100).toFixed(0)
                                            : 0}
                                        %)
                                    </h5>

                                    <Progress
                                        strokeColor="#ff4d4f"
                                        percent={
                                            totalExpenseTurnover > 0
                                                ? Number(
                                                    ((amount / totalExpenseTurnover) * 100).toFixed(0)
                                                )
                                                : 0
                                        }
                                    />
                                </div>
                            </div>
                        )
                    );
                })}
            </div>
            </div>

        </>
    );
};


export default Analitics
