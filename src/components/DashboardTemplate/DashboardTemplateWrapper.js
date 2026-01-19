import styled from "styled-components";

const DashboardTemplateWrapper = styled.section`
    display: flex;
    height: 100vh;

    aside{
       width: 220px;
       position: sticky;
       top: 0;
       background-color: #152238;
       .list-group{
            .list-group-item{
                border-radius: 10px;
                margin-bottom: 10px;
                border: 1px solid #aaa;
                padding: 0;
                overflow: hidden;
                
               a{
                    text-decoration: none;
                    background-color:  ;
                    color: black;
                    display: block;
                    padding: 7px 20px;

                }
            }
             
       }
    }

    .rightSide{
        flex: 1;
        max-height: 100vh;
        overflow: auto;
        header{
            position: sticky;
            top: 0;
            z-index: 1000;
            background-color: white;
        }

        main{

        }
    }
`;

export default DashboardTemplateWrapper;