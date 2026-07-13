import { useState, useEffect, useCallback } from 'react'
import { Modal, Select, Table } from 'antd';
import { UnorderedListOutlined, AreaChartOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import Layout from '../components/Layout/Layout'
import {Form ,Input ,message} from 'antd'
import axios from 'axios'
import Spinner from '../components/Spinner'
import moment from 'moment';
import Analitics from '../components/Analitics';
const { RangePicker } = DatePicker;


const HomePage = () => {
  const [showModal,setShowModal] = useState(false);
  const [loading,setLoading] = useState(false);
  const [alltransaction, setAlltransaction] = useState([]);
  const [frequency,setFrequency] = useState('7');
  const [selectedDate, setSelectedDate] = useState([]);
  const [type,setType] = useState('all');
  const [viewData,setViewData] = useState('table')
  const [form] = Form.useForm();
  const [editable, setEditable] = useState(null)

  //tableb data
  const columns = [
    {
      title:'Date',
      dataIndex:'date',
      render : (text) => <span>{moment(text).format('YYYY-MM-DD')}</span>
    },
    {
      title:'Amount',
      dataIndex:'amount',
    },
    {
      title:'Type',
      dataIndex:'type',
    },
    {
      title:'Category',
      dataIndex:'category',
    },
    {
      title:'Reference',
      dataIndex:'reference',
    },
     {
      title:'Description',
      dataIndex:'description',
    },
   {
  title: 'Action',
  render: (text, record) => (
    <div>
      <EditOutlined onClick={() => {
        setEditable(record)
        setShowModal(true)
      }}/>
      <DeleteOutlined className='mx-2' onClick={() => {
        handleDelete(record);
      }} />
    </div>
  ),
}
  ]

//getall transaction
const getAllTransactions = useCallback(async () => {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    setLoading(true);

   const res = await axios.post(
  'https://expense-mern-app-liay.onrender.com/api/v1/transactions/get-transaction',
  {
    userid: user._id,
    frequency,
    selectedDate,
    type,
  }
);

console.log("Response:", res.data);

setAlltransaction(res.data);
setLoading(false);  

  } catch (error) {
    setLoading(false);
    console.log(error);
    message.error('Fetch Issue with Transaction');
  }
}, [frequency, selectedDate, type]);

//useEffect Hook
useEffect(() => {
  getAllTransactions();
}, [getAllTransactions]);

//delete handler
const handleDelete = async (record) => {
  try {
    setLoading(true);

    await axios.post(
      'https://expense-mern-app-liay.onrender.com/api/v1/transactions/delete-transaction',
      {
        transactionId: record._id,
      }
    );

    message.success('Transaction Deleted');

    await getAllTransactions(); // <-- ઉમેર

    setLoading(false);
  } catch (error) {
    setLoading(false);
    message.error('Unable to Delete');
  }
};

  //form handling
const handleSubmit = async (values) => {
  try {
    const user = JSON.parse(localStorage.getItem('user'));

    setLoading(true);

    if (editable) {
      await axios.post('https://expense-mern-app-liay.onrender.com/api/v1/transactions/edit-transaction', {
        payload: {
          ...values,
          userid: user._id,
        },
        transactionId: editable._id,
      });

      message.success('Transaction Updated Successfully');
    } else {
      await axios.post('https://expense-mern-app-liay.onrender.com/api/v1/transactions/add-transaction', {
        ...values,
        userid: user._id,
      });

      message.success('Transaction Added Successfully');
    }

    await getAllTransactions(); // <-- data ફરી fetch

    form.resetFields();
    setEditable(null);
    setShowModal(false);

    setLoading(false);
  } catch (error) {
    setLoading(false);
    console.log(error);
    message.error('Something went wrong');
  }
};
  return (
    
    <Layout>
      {loading && <Spinner />}
     <div className="filters">
        <div>
          <h6>Select Frequency</h6>
          <Select value={frequency} onChange={(value) => setFrequency(value)}>
            <Select.Option value='7'>Last 1 week</Select.Option>
             <Select.Option value='30'>Last 1 month</Select.Option>
              <Select.Option value='365'>Last 1 year</Select.Option>
               <Select.Option value='custom'>Custom</Select.Option>
              
          </Select>
           {frequency === 'custom' && <RangePicker 
               value={selectedDate} 
               onChange={(values) => setSelectedDate(values)}
                />}
        </div>

        <div>
          <h6>Select Type</h6>
          <Select value={type} onChange={(value) => setType(value)}>
            <Select.Option value='all'>ALL</Select.Option>
             <Select.Option value='income'>INCOME</Select.Option>
              <Select.Option value='expense'>EXPENSE</Select.Option>
               
              
          </Select>
           {type === 'custom' && <RangePicker 
               value={selectedDate} 
               onChange={(values) => setSelectedDate(values)}
                />}
        </div>
        <div className='switch-icons'>
            <UnorderedListOutlined
               className={`mx-2 ${
                viewData === 'table' ? 'active-icon' : 'inactive-icon'
              }`}
  onClick={() => setViewData('table')}
/>
            <AreaChartOutlined
  className={`mx-2 ${
    viewData === 'analytics' ? 'active-icon' : 'inactive-icon'
  }`}
  onClick={() => setViewData('analytics')}
/>
          </div>
        <div>
          
          <button className="btn btn-primary"
           onClick={() => setShowModal(true)}>
            Add new
            </button>
        </div>
      </div>
      <div className="content">
        {viewData === 'table' ? <Table
  columns={columns}
  dataSource={alltransaction}
  rowKey="_id"
/>
: <Analitics alltransaction={alltransaction} />
}
        
      </div>
      

        <Modal
  title={editable ? "Edit Transaction" : "Add Transaction"}
  open={showModal}
  onCancel={() => setShowModal(false)}
  footer={false}
  width={700}
  className="transaction-modal"
>

       <div className="transaction-form">
  <Form
    form={form}
    layout="vertical"
    onFinish={handleSubmit}
    initialValues={editable}
  >
    <div className="row">
      <Form.Item label="Amount" name="amount" className="col-md-6">
        <Input placeholder="Enter amount" />
      </Form.Item>

      <Form.Item label="Type" name="type" className="col-md-6">
        <Select
          options={[
            { value: "income", label: "Income" },
            { value: "expense", label: "Expense" },
          ]}
        />
      </Form.Item>
    </div>

    <div className="row">
      <Form.Item label="Category" name="category" className="col-md-6">
        <Select
          options={[
            { value: "salary", label: "Salary" },
            { value: "food", label: "Food" },
            { value: "movie", label: "Movie" },
            { value: "medical", label: "Medical" },
            { value: "tip", label: "Tip" },
            { value: "fee", label: "Fee" },
            { value: "tax", label: "Tax" },
            { value: "bills", label: "Bills" },
            { value: "project", label: "Project" },
          ]}
        />
      </Form.Item>

      <Form.Item label="Date" name="date" className="col-md-6">
        <Input type="date" />
      </Form.Item>
    </div>

    <Form.Item label="Reference" name="reference">
      <Input placeholder="Reference" />
    </Form.Item>

    <Form.Item label="Description" name="description">
      <Input.TextArea rows={3} placeholder="Description" />
    </Form.Item>

    <button type="submit" className="save-btn">
      Save Transaction
    </button>
  </Form>
</div>
          

      </Modal>
    </Layout>
  )
};

export default HomePage
