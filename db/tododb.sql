--
-- PostgreSQL database dump
--

\restrict IY1oGLPQV4e2KMcdmjlw5h0PaGi6M1wrIIsxX0zES37Ley3cOwTJWUlHMVIhTJL

-- Dumped from database version 17.8
-- Dumped by pg_dump version 17.8

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: todo; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.todo (
    todo_id integer NOT NULL,
    description character varying(255) NOT NULL,
    completed boolean DEFAULT false
);


ALTER TABLE public.todo OWNER TO postgres;

--
-- Name: todo_todo_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.todo_todo_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.todo_todo_id_seq OWNER TO postgres;

--
-- Name: todo_todo_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.todo_todo_id_seq OWNED BY public.todo.todo_id;


--
-- Name: todo todo_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.todo ALTER COLUMN todo_id SET DEFAULT nextval('public.todo_todo_id_seq'::regclass);


--
-- Data for Name: todo; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.todo (todo_id, description, completed) FROM stdin;
17	create YELP clone app using PERN stack	f
22	learn AWS while applying for a job, and get the free certificate	f
18	apply for a full stack dev/software engineer job	f
15	learn more advanced CSS, and add to projects in resume	f
\.


--
-- Name: todo_todo_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.todo_todo_id_seq', 23, true);


--
-- Name: todo todo_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.todo
    ADD CONSTRAINT todo_pkey PRIMARY KEY (todo_id);


--
-- PostgreSQL database dump complete
--

\unrestrict IY1oGLPQV4e2KMcdmjlw5h0PaGi6M1wrIIsxX0zES37Ley3cOwTJWUlHMVIhTJL

